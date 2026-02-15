import { Injectable } from '@nestjs/common';

/**
 * SQL Sanitizer - validates AI-generated SQL queries before execution.
 *
 * Security layers:
 *  1. Only SELECT statements allowed
 *  2. Dangerous keywords blocked (DROP, TRUNCATE, ALTER, etc.)
 *  3. Multi-statement queries blocked (no semicolons except at end)
 *  4. Comment injection blocked
 *  5. Table whitelist - only AIQueryable tables allowed
 *  6. Row limit enforcement
 */
@Injectable()
export class SqlSanitizer {
  private static readonly DANGEROUS_KEYWORDS = [
    'DROP',
    'TRUNCATE',
    'ALTER',
    'CREATE',
    'GRANT',
    'REVOKE',
    'INSERT',
    'UPDATE',
    'DELETE',
    'EXEC',
    'EXECUTE',
    'CALL',
    'INTO',
    'COPY',
    'pg_',
    'information_schema',
  ];

  private static readonly MAX_ROWS = 50;

  /**
   * Validate an AI-generated SQL query against security rules.
   */
  validateQuery(
    sql: string,
    allowedTables: string[],
  ): { valid: boolean; reason?: string } {
    if (!sql || sql.trim().length === 0) {
      return { valid: false, reason: 'Empty query.' };
    }

    const normalized = sql.trim();

    // 1. Must start with SELECT
    if (!/^\s*SELECT\b/i.test(normalized)) {
      return {
        valid: false,
        reason: 'Only SELECT queries are allowed.',
      };
    }

    // 2. Block comment injection
    if (normalized.includes('--') || /\/\*/.test(normalized)) {
      return {
        valid: false,
        reason: 'SQL comments are not allowed.',
      };
    }

    // 3. Block multi-statement (semicolons in the middle)
    const withoutTrailingSemicolon = normalized.replace(/;\s*$/, '');
    if (withoutTrailingSemicolon.includes(';')) {
      return {
        valid: false,
        reason: 'Multi-statement queries are not allowed.',
      };
    }

    // 4. Block dangerous keywords
    const upperSql = normalized.toUpperCase();
    for (const keyword of SqlSanitizer.DANGEROUS_KEYWORDS) {
      // Use word-boundary matching to avoid false positives
      const regex = new RegExp(`\\b${keyword}\\b`, 'i');
      if (regex.test(upperSql)) {
        // Allow "INTO" only inside "CAST(...)" patterns — but for safety, block it entirely
        // The AI shouldn't generate INSERT INTO, SELECT INTO, or COPY INTO
        return {
          valid: false,
          reason: `The keyword "${keyword}" is not allowed in AI queries.`,
        };
      }
    }

    // 5. Table whitelist check
    const tablesInQuery = this.extractTableReferences(normalized);
    const lowerAllowed = allowedTables.map((t) => t.toLowerCase());

    for (const table of tablesInQuery) {
      if (!lowerAllowed.includes(table.toLowerCase())) {
        return {
          valid: false,
          reason: `Access to table "${table}" is not allowed.`,
        };
      }
    }

    return { valid: true };
  }

  /**
   * Enforce a maximum row LIMIT on the query.
   */
  enforceLimitOnQuery(sql: string): string {
    const normalized = sql.trim().replace(/;\s*$/, '');
    const upperSql = normalized.toUpperCase();

    // If no LIMIT clause, add one
    if (!upperSql.includes('LIMIT')) {
      return `${normalized} LIMIT ${SqlSanitizer.MAX_ROWS}`;
    }

    // If LIMIT exists, cap it
    const limitMatch = normalized.match(/LIMIT\s+(\d+)/i);
    if (limitMatch) {
      const currentLimit = parseInt(limitMatch[1], 10);
      if (currentLimit > SqlSanitizer.MAX_ROWS) {
        return normalized.replace(
          /LIMIT\s+\d+/i,
          `LIMIT ${SqlSanitizer.MAX_ROWS}`,
        );
      }
    }

    return normalized;
  }

  /**
   * Extract referenced table names from a SQL query.
   * Looks for patterns: FROM schema.table, JOIN schema.table
   */
  private extractTableReferences(sql: string): string[] {
    const tables: string[] = [];
    // Match FROM/JOIN followed by optional schema.tablename
    const regex =
      /(?:FROM|JOIN)\s+([a-zA-Z_][a-zA-Z0-9_]*(?:\.[a-zA-Z_][a-zA-Z0-9_]*)?)(?:\s|$|,|\))/gi;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(sql)) !== null) {
      tables.push(match[1]);
    }

    // Also match subqueries: (SELECT ... FROM schema.table)
    // The regex above already handles nested FROM clauses

    return [...new Set(tables)]; // deduplicate
  }
}
